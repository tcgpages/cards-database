import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ウルガモス" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "太陽の 化身と される。 寒さが 厳しい 冬に 現われ 震える ポケモンたちを 救った。" },
	stage: "Stage1",
	evolveFrom: { ja: "メラルバ" },

	attacks: [
		{
			name: { ja: "ソルポーター" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を上から5枚見て、その中の「プラズマ団」のカードをすべて、相手に見せてから、手札に加える。残りのカードはトラッシュする。" },
		},
		{
			name: { ja: "きゅうけつ" },
			damage: 50,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "相手のバトルポケモンに与えたダメージぶん、このポケモンのHPを回復する。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567524,
				tcgplayer: 602787,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 567524,
				tcgplayer: 602787,
			},
		},
	],
	rarity: "Rare",
	dexId: [637],
}

export default card
