import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "バルジーナBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 140,
	types: ["Darkness"],
	stage: "BREAK",
	evolveFrom: { ja: "バルジーナ" },

	attacks: [
		{
			name: { ja: "わざわいのつばさ" },
			cost: ["Colorless"],
			effect: { ja: "相手のポケモン全員に、弱点・抵抗力の計算をせず、それぞれ20ダメージ。相手の場のポケモンについている「ポケモンのどうぐ」をすべてトラッシュする。" },
		},
	],

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 602121,
				cardmarket: 553798,
			},
		},
	],
	rarity: "Promo",
	dexId: [630],
}

export default card
