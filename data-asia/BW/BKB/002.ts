import { Card } from "../../../interfaces"
import Set from "../BKB"

const card: Card = {
	set: Set,
	name: { ja: "プルリル" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "ベールの ような 手足を 巻きつけ しびれさせると ８０００メートルの 深海に 連れこんで 殺すのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "すいとる" },
			damage: 10,
			cost: ["Water", "Colorless"],
			effect: { ja: "このポケモンのHPを「10」回復する。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604954,
				cardmarket: 568014,
			},
		},
	],
	rarity: "None",
	dexId: [592],
}

export default card
