import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "オオスバメ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "森に 住む 獲物を 見つけると 上空から 急降下。 鋭い ツメで 捕まえる。" },
	stage: "Stage1",
	evolveFrom: { ja: "スバメ" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Δ（デルタ）プラス" },
			effect: { ja: "このポケモンが、ワザのダメージで相手のポケモンをきぜつさせたなら、サイドを1枚多くとる。" },
		},
	],

	attacks: [
		{
			name: { ja: "つつく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "つばさでうつ" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563667,
				tcgplayer: 603871,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563667,
				tcgplayer: 603871,
			},
		},
	],
	rarity: "Rare",
	dexId: [277],
}

export default card
