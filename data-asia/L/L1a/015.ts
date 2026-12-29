import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ホウオウLEGEND" },
	illustrator: "Shinji Higuchi",
	category: "Pokemon",
	hp: 140,
	types: ["Fire"],

	description: { ja: "なないろの みごとな つばさで せかいの そらを とびつづけると しんわに つたえられる ポケモン。" },
	stage: "Basic",
	suffix: "Legend",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "せいなるにじ" },
			effect: { ja: "このポケモンについているエネルギーは、すべて炎エネルギーになる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ぐれんのつばさ" },
			damage: 100,
			cost: ["Fire", "Fire", "Fire", "Fire"],
			effect: { ja: "このポケモンについているエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669929,
				tcgplayer: 608017,
			},
		},
		{ type: "holo" },
	],
	rarity: "LEGEND",
	dexId: [250],
}

export default card
