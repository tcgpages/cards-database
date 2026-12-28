import { Card } from "../../../interfaces"
import Set from "../HSP"

const card: Card = {
	set: Set,
	name: { ja: "ホイーガ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "硬い 殻に 守られている。 タイヤのように 回転して 敵に 激しく 体当たりする。" },
	stage: "Stage1",
	evolveFrom: { ja: "フシデ" },

	attacks: [
		{
			name: { ja: "どくばり" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
		{
			name: { ja: "ころがる" },
			damage: 50,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 875515 },
		},
	],
	rarity: "None",
	dexId: [544],
}

export default card
