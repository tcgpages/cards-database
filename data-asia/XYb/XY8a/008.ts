import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "ビビヨン" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "住んでいる 気候や 風土によって 羽の 模様が 違う ポケモン。 色鮮やかな りんぷんを まく。" },
	stage: "Stage2",
	evolveFrom: { ja: "コフーライ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "エナジーカラー" },
			effect: { ja: "コインを1回投げオモテなら、自分の山札から基本エネルギーを1枚選び、自分のポケモンにつける。そして山札を切る。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ねむりごな" },
			damage: 60,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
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
				cardmarket: 563326,
				tcgplayer: 604054,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563326 },
		},
	],
	rarity: "Rare",
	dexId: [666],
}

export default card
