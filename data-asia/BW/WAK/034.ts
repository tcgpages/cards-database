import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "ゾロア" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "相手そっくりに 化けているように みせかけ だましたり 驚かして そのすきに 逃げだすことが 多い。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ダブルひっかき" },
			damage: "20×",
			cost: ["Darkness", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567936 },
		},
	],
	rarity: "None",
	dexId: [570],
}

export default card
