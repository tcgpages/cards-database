import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "トドゼルガ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "おおきな こおりを キバで くだく。 あつい しぼうは さむさだけでなく てきの こうげきも はねかえす。" },
	stage: "Stage2",
	evolveFrom: { ja: "トドグラー" },
	level: 51,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "とうけつ" },
			effect: {
				ja: "自分の番に、このカードを手札から出してポケモンを進化させたとき、1回使える。コインを2回投げ、すべてオモテなら、相手のバトルポケモン1匹と、そのポケモンについているすべてのカードをトラッシュ（この効果はきぜつではない）。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "アイスバインド" },
			damage: 70,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "相手プレイヤーが手札を1枚トラッシュしないかぎり、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "+30" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699037,
				tcgplayer: 605834,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 699037 },
		},
	],
	rarity: "Rare",
	dexId: [365],
}

export default card
