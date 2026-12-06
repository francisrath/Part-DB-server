/*
 * This file is part of Part-DB (https://github.com/Part-DB/Part-DB-symfony).
 *
 *  Copyright (C) 2019 - 2022 Jan Böhmer (https://github.com/jbtronics)
 *
 *  This program is free software: you can redistribute it and/or modify
 *  it under the terms of the GNU Affero General Public License as published
 *  by the Free Software Foundation, either version 3 of the License, or
 *  (at your option) any later version.
 *
 *  This program is distributed in the hope that it will be useful,
 *  but WITHOUT ANY WARRANTY; without even the implied warranty of
 *  MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 *  GNU Affero General Public License for more details.
 *
 *  You should have received a copy of the GNU Affero General Public License
 *  along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */

import {Controller} from "@hotwired/stimulus";

/**
 * Switches the UI density between "comfortable" (the default) and "compact".
 * The choice is stored in the local storage and applied as data-density attribute on the <html> element. An inline
 * script in base.html.twig applies it before the page is rendered, so there is no flash on page load.
 */
export default class extends Controller {
    connect() {
        const mode = this.getMode();
        const radio = this.element.querySelector('input[value="' + mode + '"]');
        if (radio) {
            radio.checked = true;
        }
        this.apply(mode);
    }

    change(event) {
        const mode = event.target.value === 'compact' ? 'compact' : 'comfortable';
        localStorage.setItem('density', mode);
        this.apply(mode);
        //Let datatables and other size-dependent elements recalculate their layout
        window.dispatchEvent(new Event('resize'));
    }

    getMode() {
        return localStorage.getItem('density') === 'compact' ? 'compact' : 'comfortable';
    }

    apply(mode) {
        if (mode === 'compact') {
            document.documentElement.setAttribute('data-density', 'compact');
        } else {
            document.documentElement.removeAttribute('data-density');
        }
    }
}
