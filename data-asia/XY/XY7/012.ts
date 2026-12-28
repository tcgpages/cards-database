import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ビリジオン" },
	illustrator: "match",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],

	description: { ja: "素早い 身のこなしで 相手を 翻弄して ポケモンを 守ると 伝説で 伝えられている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "すくいだす" },
			cost: ["Grass"],
			effect: { ja: "自分のトラッシュからポケモンを2枚選び、相手に見せてから、手札に加える。" },
		},
		{
			name: { ja: "サイドカウンター" },
			damage: "40+",
			cost: ["Grass", "Grass"],
			effect: { ja: "自分のサイドの残り枚数が、相手のサイドの残り枚数より多いなら、80ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563524,
				tcgplayer: 603990,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563524,
				tcgplayer: 603990,
			},
		},
	],
	rarity: "Rare",
	dexId: [640],
}

export default card
