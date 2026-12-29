import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,
	name: { ja: "ガラル ヤドキングV" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 220,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "ちょうごう" },
			cost: ["Colorless"],
			effect: { ja: "自分の手札を1枚トラッシュする。その後、自分の山札を3枚引く。" },
		},
		{
			name: { ja: "はめつのひとこと" },
			cost: ["Darkness", "Colorless"],
			effect: { ja: "次の相手の番の終わりに、このワザを受けたポケモンはきぜつする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570445 },
		},
	],
	regulationMark: "E",
	rarity: "Ultra Rare",
	dexId: [199],
}

export default card
