import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "プルリル" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "ベールの ような 手足を 巻きつけ しびれさせると ８０００メートルの 深海に 連れこんで 殺すのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スプラッシュ" },
			damage: 30,
			cost: ["Water", "Water"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567915 },
		},
	],
	rarity: "None",
	dexId: [592],
}

export default card
