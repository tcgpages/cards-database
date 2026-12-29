import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "ファイヤーex" },
	illustrator: "Ken Ikuji",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],
	stage: "Basic",
	suffix: "ex",

	attacks: [
		{
			name: { ja: "フレイムギフト" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "しゃくねつのつばさ" },
			damage: 90,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "自分の炎エネルギーをすべてトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613912,
				cardmarket: 570936,
			},
		},
	],
	rarity: "Promo",
	dexId: [146],
}

export default card
