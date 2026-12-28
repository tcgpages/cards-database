import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "プテラEX" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 170,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "いわくだき" },
			damage: "30+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
		{
			name: { ja: "ランドクラッシュ" },
			damage: 70,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602086,
				cardmarket: 553618,
			},
		},
	],
	rarity: "Promo",
	dexId: [142],
}

export default card
