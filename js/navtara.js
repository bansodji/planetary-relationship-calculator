$(document).ready(function () {

    // =====================================
    // 1. TABLE TOGGLE
    // =====================================

    $(".toggle-btn").on("click", function () {

        const target = $(this).data("target");
        const targetTable = $("#" + target);

        // Hide table if its button is clicked again
        if (!targetTable.hasClass("d-none")) {
            targetTable.addClass("d-none");
            $(this).removeClass("active");
            return;
        }

        // Hide all tables and deactivate all buttons
        $("#nakshatra, #navtaraPaddati, #navtara").addClass("d-none");
        $(".toggle-btn").removeClass("active");

        // Show selected table
        targetTable.removeClass("d-none");
        $(this).addClass("active");
    });


    // =====================================
    // 2. NAKSHATRA LIST
    // =====================================

    const nakshatras = [
        "Ashwini",
        "Bharani",
        "Krittika",
        "Rohini",
        "Mrigashira",
        "Ardra",
        "Punarvasu",
        "Pushya",
        "Ashlesha",
        "Magha",
        "Purva Phalguni",
        "Uttara Phalguni",
        "Hasta",
        "Chitra",
        "Swati",
        "Vishakha",
        "Anuradha",
        "Jyeshtha",
        "Mula",
        "Purva Ashadha",
        "Uttara Ashadha",
        "Shravana",
        "Dhanishtha",
        "Shatabhisha",
        "Purva Bhadrapada",
        "Uttara Bhadrapada",
        "Revati"
    ];


    // =====================================
    // 3. TARA CATEGORIES
    // =====================================

    const taraCategories = [
        { name: "Sampat", nature: "✅" },
        { name: "Vipat", nature: "❌" },
        { name: "Kshema", nature: "✅" },
        { name: "Pratyari", nature: "❌" },
        { name: "Sadhak", nature: "✅" },
        { name: "Naidhana", nature: "❌" },
        { name: "Mitra", nature: "✅" },
        { name: "Ati Mitra", nature: "✅" }
    ];


    // =====================================
    // 4. POPULATE JANMA NAKSHATRA DROPDOWN
    // =====================================

    const dropdown = $("#janmaNakshatra");

    dropdown.empty();

    nakshatras.forEach((nakshatra, index) => {
        dropdown.append(
            `<option value="${index}">${index+1}. ${nakshatra}</option>`
        );
    });

    // Default selection: Ashwini
    dropdown.val("0");


    // =====================================
    // 5. GENERATE NAVTARA TABLE
    // =====================================

    function generateTaraTable() {

        const selectedIndex = Number(dropdown.val());

        let tableHTML = "";


        // ---------------------------------
        // JANMA ROW
        // ---------------------------------

        tableHTML += `
            <tr>
                <td>1</td>
                <td><strong>${nakshatras[selectedIndex]}</strong></td>
                <td>—</td>
                ${[0, 1, 2].map(cycle => {

            const index = (selectedIndex + cycle * 9) % 27;

            return `
                        <td>${index + 1}. ${nakshatras[index]}</td>
                    `;

        }).join("")}
            </tr>
        `;


        // ---------------------------------
        // REMAINING EIGHT TARA ROWS
        // ---------------------------------

        taraCategories.forEach((tara, taraIndex) => {

            const rowStart = (selectedIndex + taraIndex + 1) % 27;
            const sno = taraIndex + 2;

            tableHTML += `
                <tr>
                    <td>${sno}</td>
                    <td><strong>${tara.name}</strong></td>
                    <td>${tara.nature}</td>

                    ${[0, 1, 2].map(cycle => {

                const index = (rowStart + cycle * 9) % 27;

                return `
                            <td>${index + 1}. ${nakshatras[index]}</td>
                        `;

            }).join("")}

                </tr>
            `;
        });


        // Insert generated rows into table
        $("#taraBalaBody").html(tableHTML);
    }


    // =====================================
    // 6. INITIAL TABLE GENERATION
    // =====================================

    generateTaraTable();


    // =====================================
    // 7. UPDATE TABLE ON DROPDOWN CHANGE
    // =====================================

    dropdown.on("change", function () {
        generateTaraTable();
    });

});