import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "メガレックウザEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Colorless"],
	stage: "MEGA",
	evolveFrom: { ja: "レックウザEX" },
	suffix: "EX",

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Θ（シータ）マックス" },
			effect: { ja: "このポケモンになったとき、このポケモンのHPをすべて回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "エメラルドブレイク" },
			damage: "30×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチポケモンの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563607 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563607 },
		},
	],
	rarity: "Secret Rare",
	dexId: [384],
}

export default card
