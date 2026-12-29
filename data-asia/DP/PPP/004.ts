import { Card } from "../../../interfaces"
import Set from "../PPP"

const card: Card = {
	set: Set,
	name: { ja: "マナフィ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Basic",
	level: "32",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "アクアスキン" },
			effect: { ja: "このポケモンに、手札から水エネルギーをつけるたび、このポケモンのダメージカウンターを2個とる。" },
		},
	],

	attacks: [
		{
			name: { ja: "みつけだす" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分の山札の好きなカードを1枚、手札に加える。その後、山札を切る。" },
		},
		{
			name: { ja: "ふんすい" },
			damage: 30,
			cost: ["Water", "Water"],
			effect: { ja: "のぞむなら、自分の手札の水の基本エネルギーを2枚まで選び、自分のベンチポケモンに好きなようにつけてよい。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613886,
				cardmarket: 566515,
			},
		},
	],
	rarity: "Promo",
	dexId: [490],
}

export default card
