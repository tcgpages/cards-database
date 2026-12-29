import { Card } from "../../../interfaces"
import Set from "../BKt"

const card: Card = {
	set: Set,
	name: { ja: "テラキオン" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: { ja: "人間 同士の 戦争によって 住処を 失った ポケモンたちを 守るため 人間と 戦った。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ロックスマッシュ" },
			damage: 40,
			cost: ["Fighting", "Colorless"],
		},
		{
			name: { ja: "せいなるつるぎ" },
			damage: 100,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「せいなるつるぎ」を使えない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 605020,
				cardmarket: 569828,
			},
		},
	],
	rarity: "None",
	dexId: [639],
}

export default card
