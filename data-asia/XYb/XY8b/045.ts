import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "バリヤード" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 70,
	types: ["Fairy"],

	description: { ja: "人を 信じこませるのが うまい。 パントマイムで 作った 壁が 本当に 現れるという。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ベンチバリア" },
			effect: { ja: "このポケモンがいるかぎり、自分のベンチポケモン全員は、ワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ジャグリング" },
			damage: "10×",
			cost: ["Fairy", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563428,
				tcgplayer: 604102,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563428 },
		},
	],
	rarity: "Common",
	dexId: [122],
}

export default card
