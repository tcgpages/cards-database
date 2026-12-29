import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ネオラント" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "深い 海の 底で 暮らす。 ４枚の ヒレの 模様を 光らせて 獲物を おびき寄せる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ケイコウオ" },

	attacks: [
		{
			name: { ja: "ネオンサイン" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からポケモンを2枚まで選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "みずのはどう" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563977,
				tcgplayer: 603599,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563977 },
		},
	],
	rarity: "Uncommon",
	dexId: [457],
}

export default card
