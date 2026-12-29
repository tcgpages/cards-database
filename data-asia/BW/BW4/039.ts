import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "プテラ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "恐竜時代の 大空を 飛び回っていた ポケモン。 ノコギリのような キバを 持つ。" },
	stage: "RESTORED",
	evolveFrom: { ja: "ひみつのコハク プテラ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "げんしのさけび" },
			effect: { ja: "このポケモンがいるかぎり、自分のポケモンが使うワザの、バトルポケモンへのダメージは「+10」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "つばさでうつ" },
			damage: 40,
			cost: ["Colorless", "Colorless", "Colorless"],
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
				cardmarket: 569272,
				tcgplayer: 601360,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [142],
}

export default card
