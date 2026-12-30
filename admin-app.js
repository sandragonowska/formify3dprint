const $ = id => document.getElementById(id);
    const loginPanel = $("loginPanel");
    const adminPanel = $("adminPanel");
    const configNotice = $("configNotice");
    let supabaseClient = null;
    let previewUrl = null;
    let editingReviewId = null;
    let categories = Array.from($("category").options, option => ({
      id: option.value,
      name_mk: option.textContent,
      sort_order: 0
    }));

    function showMessage(element, message, type = "") {
      element.textContent = message;
      element.className = `notice${type ? ` ${type}` : ""}`;
      element.hidden = !message;
    }

    function productErrorMessage(error) {
      const message = error?.message || String(error);
      if (error?.code === "PGRST204" || (/\bprice\b.*\bcolumn\b|\bcolumn\b.*\bprice\b/i.test(message))) {
        return `Полето за цена недостасува во базата. Изврши ја supabase-price-migration.sql во Supabase SQL Editor. (${message})`;
      }
      return message;
    }

    function productCodeFromId(id) {
      const identifier = String(id ?? "").replace(/-/g, "").slice(0, 16).toUpperCase();
      if (!identifier) throw new Error("Cannot identify a product without its database ID.");
      return `F3D-${identifier}`;
    }

    async function loadCategories() {
      const { data, error } = await supabaseClient
        .from("categories")
        .select("id, name_mk, name_en, name_sq, icon, color, sort_order")
        .order("sort_order", { ascending: true })
        .order("id", { ascending: true });
      if (error) throw error;

      categories = data;
      const select = $("category");
      const selectedId = select.value;
      select.replaceChildren(...categories.map(category => {
        const option = document.createElement("option");
        option.value = category.id;
        option.textContent = category.name_mk;
        return option;
      }));
      if (categories.some(category => category.id === selectedId)) select.value = selectedId;
    }

    async function loadProducts() {
      showMessage($("listMessage"), "");
      showMessage($("orderingMessage"), "");
      const { data, error } = await supabaseClient
        .from("products")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });
      if (error) throw error;

      const list = $("productList");
      const orderingList = $("orderingProductList");
      list.replaceChildren();
      orderingList.replaceChildren();
      if (!data.length) {
        const empty = document.createElement("p");
        empty.className = "hint";
        empty.textContent = "Сè уште нема производи додадени преку админот.";
        list.append(empty);
        orderingList.append(empty.cloneNode(true));
        return;
      }

      const categoryLabels = new Map(categories.map(category => [category.id, category.name_mk]));
      for (const product of data) {
        const row = document.createElement("article");
        row.className = "item";
        if (product.image_path) {
          const image = document.createElement("img");
          image.alt = "";
          image.src = window.publicImage(product.image_path);
          row.append(image);
        } else {
          const spacer = document.createElement("span");
          row.append(spacer);
        }

        const info = document.createElement("div");
        const title = document.createElement("p");
        title.className = "item-title";
        title.textContent = `${product.product_code || productCodeFromId(product.id)} · ${product.name_mk}`;
        const description = document.createElement("p");
        description.className = "item-info";
        description.textContent = `${categoryLabels.get(product.category) || product.category} · ${product.description_mk}`;
        const priceEdit = document.createElement("div");
        priceEdit.className = "price-edit";
        const priceId = `price-${product.id}`;
        const priceLabel = document.createElement("label");
        priceLabel.htmlFor = priceId;
        priceLabel.textContent = "Цена (ден.)";
        const priceInput = document.createElement("input");
        priceInput.id = priceId;
        priceInput.type = "number";
        priceInput.min = "0";
        priceInput.step = "1";
        priceInput.inputMode = "numeric";
        priceInput.placeholder = "по договор";
        priceInput.value = product.price ?? "";
        priceInput.setAttribute("aria-label", `Цена во денари за ${product.name_mk}`);
        const savePrice = document.createElement("button");
        savePrice.className = "price-save";
        savePrice.type = "button";
        savePrice.textContent = "Зачувај цена";
        savePrice.addEventListener("click", () => updateProductPrice(product, priceInput, savePrice));
        priceInput.addEventListener("keydown", event => {
          if (event.key === "Enter") {
            event.preventDefault();
            updateProductPrice(product, priceInput, savePrice);
          }
        });
        priceEdit.append(priceLabel, priceInput, savePrice);
        info.append(title, description, priceEdit);
        row.append(info);

        const actions = document.createElement("div");
        actions.className = "item-actions";
        if (product.legacy_key) {
          const toggle = document.createElement("button");
          toggle.className = "toggle-product";
          toggle.type = "button";
          toggle.textContent = product.is_active ? "Сокриј" : "Прикажи";
          toggle.addEventListener("click", () => toggleLegacyProduct(product, toggle));
          actions.append(toggle);
        }
        const remove = document.createElement("button");
        remove.className = "delete";
        remove.type = "button";
        remove.textContent = "Избриши";
        remove.setAttribute("aria-label", `Избриши производ ${product.name_mk}`);
        remove.addEventListener("click", () => deleteProduct(product, remove));
        actions.append(remove);
        row.append(actions);
        list.append(row);

        if (product.is_active === true) {
          const orderRow = document.createElement("article");
          orderRow.className = "item ordering-item";
          if (product.image_path) {
            const image = document.createElement("img");
            image.alt = "";
            image.src = window.publicImage(product.image_path);
            orderRow.append(image);
          } else {
            orderRow.append(document.createElement("span"));
          }

          const orderInfo = document.createElement("div");
          const orderTitle = document.createElement("p");
          orderTitle.className = "item-title";
          orderTitle.textContent = `${product.product_code || productCodeFromId(product.id)} · ${product.name_mk}`;
          const orderEdit = document.createElement("div");
          orderEdit.className = "price-edit";
          const orderId = `sort-order-${product.id}`;
          const orderLabel = document.createElement("label");
          orderLabel.htmlFor = orderId;
          orderLabel.textContent = "Редослед (помалку = повисоко)";
          const orderInput = document.createElement("input");
          orderInput.id = orderId;
          orderInput.type = "number";
          orderInput.min = "0";
          orderInput.step = "1";
          orderInput.required = true;
          orderInput.inputMode = "numeric";
          orderInput.value = product.sort_order ?? 0;
          orderInput.setAttribute("aria-label", `Редослед за ${product.name_mk}`);
          const saveOrder = document.createElement("button");
          saveOrder.className = "price-save";
          saveOrder.type = "button";
          saveOrder.textContent = "Зачувај";
          saveOrder.addEventListener("click", () => updateProductOrder(product, orderInput, saveOrder));
          orderInput.addEventListener("keydown", event => {
            if (event.key === "Enter") {
              event.preventDefault();
              updateProductOrder(product, orderInput, saveOrder);
            }
          });
          orderEdit.append(orderLabel, orderInput, saveOrder);
          orderInfo.append(orderTitle, orderEdit);
          orderRow.append(orderInfo);
          orderingList.append(orderRow);
        }
      }

      if (!orderingList.childElementCount) {
        const empty = document.createElement("p");
        empty.className = "hint";
        empty.textContent = "Нема активни производи за уредување на редоследот.";
        orderingList.append(empty);
      }
    }

    async function loadReviews() {
      showMessage($("reviewListMessage"), "");
      const { data, error } = await supabaseClient
        .from("customer_reviews")
        .select("*")
        .order("is_published", { ascending: true })
        .order("review_date", { ascending: false })
        .order("created_at", { ascending: false });
      if (error) throw error;

      const list = $("reviewList");
      list.replaceChildren();
      if (!data.length) {
        const empty = document.createElement("p");
        empty.className = "hint";
        empty.textContent = "Сè уште нема внесени рецензии.";
        list.append(empty);
        return;
      }

      for (const review of data) {
        const row = document.createElement("article");
        row.className = "review-admin-item";

        const info = document.createElement("div");
        const title = document.createElement("p");
        title.className = "item-title";
        title.textContent = `${review.display_name}${review.instagram_username ? ` · @${review.instagram_username}` : ""}`;
        const detail = document.createElement("p");
        detail.className = "item-info";
        const date = String(review.review_date || "").split("-").reverse().join(".");
        detail.textContent = `${review.product_name_mk}${review.product_color_mk ? ` · ${review.product_color_mk}` : ""}${review.city_mk ? ` · ${review.city_mk}` : ""} · ${date} · ${review.rating}/5`;
        const quote = document.createElement("p");
        quote.className = "review-admin-quote";
        quote.textContent = review.review_text_mk;
        const status = document.createElement("span");
        status.className = `review-admin-status${review.is_published ? " published" : ""}`;
        status.textContent = review.is_published ? "Објавена" : "Нацрт";
        info.append(title, detail, quote, status);

        const actions = document.createElement("div");
        actions.className = "item-actions";
        const edit = document.createElement("button");
        edit.className = "toggle-product";
        edit.type = "button";
        edit.textContent = "Уреди";
        edit.addEventListener("click", () => editReview(review));
        const toggle = document.createElement("button");
        toggle.className = "toggle-product";
        toggle.type = "button";
        toggle.textContent = review.is_published ? "Сокри" : "Објави";
        toggle.addEventListener("click", () => toggleReviewPublication(review, toggle));
        const remove = document.createElement("button");
        remove.className = "delete";
        remove.type = "button";
        remove.textContent = "Избриши";
        remove.addEventListener("click", () => deleteReview(review, remove));
        actions.append(edit, toggle, remove);

        row.append(info, actions);
        list.append(row);
      }
    }

    function setReviewFormMode(isEditing) {
      $("reviewFormTitle").textContent = isEditing ? "Уреди рецензија" : "Додај рецензија";
      $("saveReviewButton").textContent = isEditing ? "Зачувај промени" : "Зачувај рецензија";
      $("cancelReviewEdit").hidden = !isEditing;
    }

    function resetReviewForm() {
      $("reviewForm").reset();
      $("reviewId").value = "";
      const localDate = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 10);
      $("reviewDate").value = localDate;
      editingReviewId = null;
      setReviewFormMode(false);
    }

    function editReview(review) {
      editingReviewId = review.id;
      $("reviewId").value = review.id;
      $("reviewName").value = review.display_name || "";
      $("reviewInstagram").value = review.instagram_username || "";
      $("reviewDate").value = review.review_date || "";
      $("reviewRating").value = String(review.rating || 5);
      $("reviewProductMk").value = review.product_name_mk || "";
      $("reviewProductEn").value = review.product_name_en || "";
      $("reviewProductSq").value = review.product_name_sq || "";
      $("reviewColorMk").value = review.product_color_mk || "";
      $("reviewColorEn").value = review.product_color_en || "";
      $("reviewColorSq").value = review.product_color_sq || "";
      $("reviewCityMk").value = review.city_mk || "";
      $("reviewCityEn").value = review.city_en || "";
      $("reviewCitySq").value = review.city_sq || "";
      $("reviewTextMk").value = review.review_text_mk || "";
      $("reviewTextEn").value = review.review_text_en || "";
      $("reviewTextSq").value = review.review_text_sq || "";
      $("reviewConsent").checked = review.consent_to_publish === true;
      $("reviewPublish").checked = review.is_published === true;
      setReviewFormMode(true);
      showMessage($("reviewFormMessage"), "");
      $("reviewForm").scrollIntoView({ behavior: "smooth", block: "start" });
      $("reviewName").focus({ preventScroll: true });
    }

    async function toggleReviewPublication(review, button) {
      const publish = !review.is_published;
      if (publish && !review.consent_to_publish) {
        showMessage($("reviewListMessage"), "Потврди согласност пред да ја објавиш рецензијата.", "error");
        return;
      }

      button.disabled = true;
      showMessage($("reviewListMessage"), "");
      try {
        const { error } = await supabaseClient
          .from("customer_reviews")
          .update({ is_published: publish })
          .eq("id", review.id);
        if (error) throw error;
        await loadReviews();
        showMessage($("reviewListMessage"), publish ? "Рецензијата е објавена." : "Рецензијата е сокриена.", "success");
      } catch (error) {
        showMessage($("reviewListMessage"), error.message || String(error), "error");
      } finally {
        button.disabled = false;
      }
    }

    async function deleteReview(review, button) {
      if (!window.confirm(`Дали сигурно сакаш да ја избришеш рецензијата од ${review.display_name}?`)) return;
      button.disabled = true;
      showMessage($("reviewListMessage"), "");
      try {
        const { error } = await supabaseClient
          .from("customer_reviews")
          .delete()
          .eq("id", review.id);
        if (error) throw error;
        await loadReviews();
        showMessage($("reviewListMessage"), "Рецензијата е избришана.", "success");
      } catch (error) {
        showMessage($("reviewListMessage"), error.message || String(error), "error");
      } finally {
        button.disabled = false;
      }
    }

    async function updateProductPrice(product, input, button) {
      const rawPrice = input.value.trim();
      const price = rawPrice === "" ? null : Number(rawPrice);
      if (price !== null && (!Number.isSafeInteger(price) || price < 0)) {
        showMessage($("listMessage"), "Цената мора да биде цел број од 0 или повеќе денари.", "error");
        input.focus();
        return;
      }

      button.disabled = true;
      showMessage($("listMessage"), "");
      try {
        const { error } = await supabaseClient
          .from("products")
          .update({ price })
          .eq("id", product.id);
        if (error) throw error;
        await loadProducts();
        showMessage($("listMessage"), "Цената е зачувана.", "success");
      } catch (error) {
        showMessage($("listMessage"), productErrorMessage(error), "error");
      } finally {
        button.disabled = false;
      }
    }

    async function updateProductOrder(product, input, button) {
      const rawOrder = input.value.trim();
      const sortOrder = rawOrder === "" ? NaN : Number(rawOrder);
      if (!Number.isSafeInteger(sortOrder) || sortOrder < 0) {
        showMessage($("orderingMessage"), "Редоследот мора да биде цел број од 0 или повеќе.", "error");
        input.focus();
        return;
      }

      button.disabled = true;
      showMessage($("orderingMessage"), "");
      try {
        const { error } = await supabaseClient
          .from("products")
          .update({ sort_order: sortOrder })
          .eq("id", product.id);
        if (error) throw error;
        await loadProducts();
        showMessage($("orderingMessage"), "Редоследот е зачуван.", "success");
      } catch (error) {
        showMessage($("orderingMessage"), error.message || String(error), "error");
      } finally {
        button.disabled = false;
      }
    }

    async function toggleLegacyProduct(product, button) {
      button.disabled = true;
      try {
        const { error } = await supabaseClient
          .from("products")
          .update({ is_active: !product.is_active })
          .eq("id", product.id);
        if (error) throw error;
        await loadProducts();
      } catch (error) {
        showMessage($("listMessage"), error.message || String(error), "error");
      } finally {
        button.disabled = false;
      }
    }

    async function deleteProduct(product, button) {
      if (!window.confirm(`Да се избрише трајно производот „${product.name_mk}“? Оваа постапка не може да се врати.`)) return;
      button.disabled = true;
      try {
        const imagePath = window.getFormifyProductImageStoragePath(product.image_path);
        const { error } = await supabaseClient.from("products").delete().eq("id", product.id);
        if (error) throw error;

        if (imagePath) {
          const { error: storageError } = await supabaseClient.storage
            .from("product-images")
            .remove([imagePath]);
          if (storageError) {
            await loadProducts();
            throw new Error(`Производот е избришан, но фотографијата не можеше да се избрише: ${storageError.message}`);
          }
        }
        await loadProducts();
      } catch (error) {
        showMessage($("listMessage"), error.message || String(error), "error");
      } finally {
        button.disabled = false;
      }
    }

    async function openAdmin() {
      const { data, error } = await supabaseClient.rpc("is_site_admin");
      if (error) throw error;
      if (!data) {
        await supabaseClient.auth.signOut();
        loginPanel.hidden = false;
        adminPanel.hidden = true;
        showMessage($("loginMessage"), "Овој корисник нема администраторски пристап.", "error");
        return;
      }

      loginPanel.hidden = true;
      adminPanel.hidden = false;
      try {
        await loadCategories();
      } catch (error) {
        showMessage($("categoryMessage"), `За да управуваш со категории, изврши ја ажурираната supabase-setup.sql: ${error.message || String(error)}`, "error");
      }
      try {
        await loadProducts();
      } catch (error) {
        showMessage($("listMessage"), error.message || String(error), "error");
      }
      try {
        await loadReviews();
      } catch (error) {
        showMessage(
          $("reviewListMessage"),
          `Неуспешно вчитување рецензии. Провери дали е извршен supabase-reviews-migration.sql: ${error.message || String(error)}`,
          "error"
        );
      }
    }

    $("loginForm").addEventListener("submit", async event => {
      event.preventDefault();
      const button = event.currentTarget.querySelector('button[type="submit"]');
      button.disabled = true;
      showMessage($("loginMessage"), "");
      try {
        const formData = new FormData(event.currentTarget);
        const { error } = await supabaseClient.auth.signInWithPassword({
          email: formData.get("email"),
          password: formData.get("password")
        });
        if (error) throw error;
        await openAdmin();
      } catch (error) {
        showMessage($("loginMessage"), error.message || String(error), "error");
      } finally {
        button.disabled = false;
      }
    });

    $("signOutButton").addEventListener("click", async () => {
      try {
        const { error } = await supabaseClient.auth.signOut();
        if (error) throw error;
        adminPanel.hidden = true;
        loginPanel.hidden = false;
      } catch (error) {
        showMessage($("formMessage"), error.message || String(error), "error");
      }
    });

    $("refreshButton").addEventListener("click", async () => {
      try {
        await loadProducts();
      } catch (error) {
        showMessage($("listMessage"), error.message || String(error), "error");
      }
    });

    $("refreshOrderingButton").addEventListener("click", async () => {
      try {
        await loadProducts();
      } catch (error) {
        showMessage($("orderingMessage"), error.message || String(error), "error");
      }
    });

    const adminTabs = Array.from(document.querySelectorAll(".admin-tab"));
    function activateAdminTab(tab, moveFocus = false) {
      for (const candidate of adminTabs) {
        const selected = candidate === tab;
        candidate.setAttribute("aria-selected", String(selected));
        candidate.tabIndex = selected ? 0 : -1;
        $(candidate.getAttribute("aria-controls")).hidden = !selected;
      }
      if (moveFocus) tab.focus();
    }

    adminTabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateAdminTab(tab));
      tab.addEventListener("keydown", event => {
        let nextIndex;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % adminTabs.length;
        else if (event.key === "ArrowLeft") nextIndex = (index - 1 + adminTabs.length) % adminTabs.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = adminTabs.length - 1;
        else return;
        event.preventDefault();
        activateAdminTab(adminTabs[nextIndex], true);
      });
    });

    $("refreshReviewsButton").addEventListener("click", async () => {
      try {
        await loadReviews();
      } catch (error) {
        showMessage($("reviewListMessage"), error.message || String(error), "error");
      }
    });

    $("cancelReviewEdit").addEventListener("click", () => {
      resetReviewForm();
      showMessage($("reviewFormMessage"), "");
    });

    $("reviewForm").addEventListener("submit", async event => {
      event.preventDefault();
      const form = event.currentTarget;
      const button = $("saveReviewButton");
      const formData = new FormData(form);
      const instagramUsername = String(formData.get("instagram_username") || "")
        .trim()
        .replace(/^@/, "")
        .toLowerCase();
      const rating = Number(formData.get("rating"));
      const consentToPublish = $("reviewConsent").checked;
      const isPublished = $("reviewPublish").checked;
      const optionalValue = name => String(formData.get(name) || "").trim() || null;

      if (instagramUsername && !/^[a-z0-9._]{1,30}$/.test(instagramUsername)) {
        showMessage($("reviewFormMessage"), "Instagram username може да содржи латинични букви, бројки, точки и долни црти.", "error");
        $("reviewInstagram").focus();
        return;
      }
      if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        showMessage($("reviewFormMessage"), "Оценката мора да биде број од 1 до 5.", "error");
        $("reviewRating").focus();
        return;
      }
      if (!consentToPublish) {
        showMessage($("reviewFormMessage"), "Потврди согласност за јавно прикажување на рецензијата.", "error");
        $("reviewConsent").focus();
        return;
      }

      button.disabled = true;
      showMessage($("reviewFormMessage"), "");
      const review = {
        display_name: String(formData.get("display_name")).trim(),
        instagram_username: instagramUsername || null,
        rating,
        review_date: String(formData.get("review_date")),
        review_text_mk: String(formData.get("review_text_mk")).trim(),
        review_text_en: optionalValue("review_text_en"),
        review_text_sq: optionalValue("review_text_sq"),
        product_name_mk: String(formData.get("product_name_mk")).trim(),
        product_name_en: optionalValue("product_name_en"),
        product_name_sq: optionalValue("product_name_sq"),
        product_color_mk: optionalValue("product_color_mk"),
        product_color_en: optionalValue("product_color_en"),
        product_color_sq: optionalValue("product_color_sq"),
        city_mk: optionalValue("city_mk"),
        city_en: optionalValue("city_en"),
        city_sq: optionalValue("city_sq"),
        consent_to_publish: consentToPublish,
        is_published: isPublished
      };

      try {
        const query = editingReviewId
          ? supabaseClient.from("customer_reviews").update(review).eq("id", editingReviewId)
          : supabaseClient.from("customer_reviews").insert(review);
        const { error } = await query;
        if (error) throw error;

        resetReviewForm();
        try {
          await loadReviews();
          showMessage($("reviewFormMessage"), "Рецензијата е зачувана.", "success");
        } catch (error) {
          showMessage($("reviewListMessage"), error.message || String(error), "error");
          showMessage($("reviewFormMessage"), `Рецензијата е зачувана, но листата не можеше да се освежи: ${error.message || String(error)}`, "error");
        }
      } catch (error) {
        showMessage($("reviewFormMessage"), error.message || String(error), "error");
      } finally {
        button.disabled = false;
      }
    });

    $("categoryForm").addEventListener("submit", async event => {
      event.preventDefault();
      const form = event.currentTarget;
      const button = form.querySelector('button[type="submit"]');
      const formData = new FormData(form);
      button.disabled = true;
      showMessage($("categoryMessage"), "");

      try {
        const category = {
          id: String(formData.get("id")).trim().toLowerCase(),
          name_mk: String(formData.get("name_mk")).trim(),
          name_en: String(formData.get("name_en")).trim(),
          name_sq: String(formData.get("name_sq")).trim(),
          icon: String(formData.get("icon")).trim() || "📦",
          color: String(formData.get("color")),
          sort_order: Math.max(0, ...categories.map(item => Number(item.sort_order) || 0)) + 10
        };
        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(category.id)) {
          throw new Error("Клучот треба да содржи мали латински букви, бројки и цртички.");
        }
        if (!category.name_mk || !category.name_en || !category.name_sq) {
          throw new Error("Внеси име за категоријата на сите три јазици.");
        }

        const { error } = await supabaseClient.from("categories").insert(category);
        if (error) throw error;

        form.reset();
        await loadCategories();
        showMessage($("categoryMessage"), "Категоријата е зачувана и додадена во филтрите.", "success");
      } catch (error) {
        showMessage($("categoryMessage"), error.message || String(error), "error");
      } finally {
        button.disabled = false;
      }
    });

    $("image").addEventListener("change", event => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      const file = event.currentTarget.files[0];
      const preview = $("imagePreview");
      if (!file) {
        preview.hidden = true;
        preview.removeAttribute("src");
        previewUrl = null;
        return;
      }
      previewUrl = URL.createObjectURL(file);
      preview.src = previewUrl;
      preview.hidden = false;
    });

    $("productForm").addEventListener("submit", async event => {
      event.preventDefault();
      const button = $("saveButton");
      button.disabled = true;
      showMessage($("formMessage"), "");
      let uploadedPath = null;
      try {
        const form = event.currentTarget;
        const formData = new FormData(form);
        const image = formData.get("image");
        if (image.size > 10 * 1024 * 1024) throw new Error("Фотографијата мора да биде помала од 10 MB.");
        const rawPrice = String(formData.get("price") || "").trim();
        const price = rawPrice === "" ? null : Number(rawPrice);
        if (price !== null && (!Number.isSafeInteger(price) || price < 0)) {
          throw new Error("Цената мора да биде цел број од 0 или повеќе денари.");
        }

        if (image.size > 0) {
          const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];
          if (!allowedTypes.includes(image.type)) throw new Error("Избери JPEG, PNG, WebP, GIF или AVIF фотографија.");
          const extension = image.name.includes(".") ? image.name.split(".").pop().toLowerCase() : "img";
          const safeExtension = /^[a-z0-9]+$/.test(extension) ? extension : "img";
          const imagePath = `${crypto.randomUUID()}.${safeExtension}`;
          const { data, error: uploadError } = await supabaseClient.storage
            .from("product-images")
            .upload(imagePath, image, { contentType: image.type, upsert: false });
          if (uploadError) throw uploadError;
          uploadedPath = data?.path || imagePath;
          if (!data?.path) throw new Error("Supabase did not return the uploaded image path.");
        }

        const { error } = await supabaseClient.from("products").insert({
          category: formData.get("category"),
          name_mk: formData.get("name_mk").trim(),
          name_en: formData.get("name_en").trim(),
          name_sq: formData.get("name_sq").trim(),
          description_mk: formData.get("description_mk").trim(),
          description_en: formData.get("description_en").trim(),
          description_sq: formData.get("description_sq").trim(),
          image_path: uploadedPath,
          label: formData.get("label").trim() || null,
          price,
          sort_order: Number(formData.get("sort_order")) || 0
        });
        if (error) throw error;

        form.reset();
        $("imagePreview").hidden = true;
        $("imagePreview").removeAttribute("src");
        if (previewUrl) URL.revokeObjectURL(previewUrl);
        previewUrl = null;
        showMessage($("formMessage"), "Производот е зачуван и додаден во каталогот.", "success");
        await loadProducts();
      } catch (error) {
        let message = productErrorMessage(error);
        if (uploadedPath) {
          const { error: cleanupError } = await supabaseClient.storage
            .from("product-images")
            .remove([uploadedPath]);
          if (cleanupError) message += ` Неуспешно чистење на прикачената слика: ${cleanupError.message}`;
        }
        showMessage($("formMessage"), message, "error");
      } finally {
        button.disabled = false;
      }
    });

    async function init() {
      try {
        supabaseClient = window.createFormifySupabaseClient();
        if (!supabaseClient) {
          loginPanel.hidden = true;
          configNotice.hidden = false;
          configNotice.textContent = "Supabase сè уште не е поврзан. Внеси Project URL и anon/public key во supabase-config.js, па отвори ја повторно страницата.";
          return;
        }

        const { data, error } = await supabaseClient.auth.getSession();
        if (error) throw error;
        if (data.session) await openAdmin();
        else loginPanel.hidden = false;
      } catch (error) {
        configNotice.hidden = false;
        configNotice.textContent = `Неуспешно иницијализирање на admin страната: ${error.message || String(error)}`;
      }
    }

    resetReviewForm();
    init();
