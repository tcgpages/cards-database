import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ガバイト" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Dragon"],

	description: { ja: "光り輝く ものが 大好きで 洞くつの 中で 見つけた 宝を 自分の巣に ため込む。" },
	stage: "Stage1",
	evolveFrom: { ja: "フカマル" },

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ひきさく" },
			damage: 40,
			cost: ["Water", "Fighting"],
			effect: { ja: "このワザのダメージは、相手のバトルポケモンにかかっている効果の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569113,
				tcgplayer: 601532,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 569113 },
		},
	],
	rarity: "Uncommon",
	dexId: [444],
}

export default card
