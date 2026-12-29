import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "ハハコモリ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: { ja: "幼い ポケモンを みつけると 口から だす 粘着糸で はっぱの 服を 縫ってあげる。" },
	stage: "Stage2",
	evolveFrom: { ja: "クルマユ" },

	attacks: [
		{
			name: { ja: "たちきる" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、すべてオモテなら、相手のバトルポケモンについているエネルギーをすべてトラッシュする。" },
		},
		{
			name: { ja: "リーフブレード" },
			damage: "70+",
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568401,
				tcgplayer: 601669,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568401,
				tcgplayer: 601669,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [542],
}

export default card
