# Posts for the Carviston blog

The posts at [carviston.com/blog](https://carviston.com/blog/), one file each in `posts/`. A daily task writes them. The website fetches a
new one from here and checks it before it goes online. `node check.mjs posts/<name>.md` tells beforehand if it would be refused.

A post is fetched once, so a later change here does not reach the website.
