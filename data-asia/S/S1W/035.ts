import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "イシヘンジンVMAX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 330,
	types: ["Fighting"],
	stage: "VMAX",
	evolveFrom: { ja: "イシヘンジンV" },

	attacks: [
		{
			name: { ja: "ストーンギフト" },
			cost: ["Fighting"],
			effect: { ja: "自分の手札から闘エネルギーを1枚選び、自分のポケモンにつける。その後、そのポケモンのHPを「120」回復する。" },
		},
		{
			name: { ja: "ダイロック" },
			damage: 200,
			cost: ["Fighting", "Fighting", "Fighting"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568548 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare VMAX",
	dexId: [874],
}

export default card
