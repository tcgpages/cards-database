import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "R団のニューラ" },
	illustrator: "Katsura Tabata",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おいつめる" },
			cost: ["Darkness"],
			effect: { ja: "次の相手の番、このワザを受けた相手は「にげる」ことができない。" },
		},
		{
			name: { ja: "れんぞくひっかき" },
			damage: "10×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを4回投げ、「おもて」の数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613729,
				cardmarket: 571184,
			},
		},
	],
	rarity: "Promo",
	dexId: [215],
}

export default card
