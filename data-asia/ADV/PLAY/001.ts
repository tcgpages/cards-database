import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "レジアイスex" },
	illustrator: "Hikaru Koike",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],
	stage: "Basic",
	suffix: "ex",

	attacks: [
		{
			name: { ja: "れいとうビーム" },
			damage: 10,
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "ひょうざんクラッシュ" },
			damage: 40,
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613909,
				cardmarket: 570928,
			},
		},
	],
	rarity: "Promo",
	dexId: [378],
}

export default card
