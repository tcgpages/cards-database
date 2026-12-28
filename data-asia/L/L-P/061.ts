import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ライコウ" },
	illustrator: "Noriko Hotta",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "あまぐもを せおっているので どんなときでも かみなりを だせる。 かみなりとともに おちてきたという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "でんじほう" },
			damage: 70,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「でんじほう」を使えない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608600,
				cardmarket: 566201,
			},
		},
	],
	rarity: "Promo",
	dexId: [243],
}

export default card
