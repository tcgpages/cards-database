import { Card } from "../../../interfaces"
import Set from "../S8a-P"

const card: Card = {
	set: Set,
	name: { ja: "ロケット団参上！" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "お互いのプレイヤーのサイドカード全てをおもてにして、お互いのプレイヤーに見えるようにする。(おもてになったサイドカードは、対戦が終わるまでそのまま)" },

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 594624 },
		},
	],
	rarity: "Classic Collection",
}

export default card
