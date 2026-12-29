import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "マスキッパ" },
	illustrator: "Shibuzoh.",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "湿地帯に 生える 木に巻きつき  甘い香りの だえきで 獲物を  誘き寄せては ひとくちで 食べる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ただれるだえき" },
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンをどくとやけどにする。" },
		},
		{
			name: { ja: "しばりつける" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 744969,
				tcgplayer: 589025,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
	dexId: [455],
}

export default card
