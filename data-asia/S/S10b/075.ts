import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,
	name: { ja: "ローブシンV" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 230,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "カウンター" },
			damage: "20+",
			cost: ["Fighting"],
			effect: { ja: "前の相手の番に、このポケモンが受けたワザのダメージと同じダメージ追加。" },
		},
		{
			name: { ja: "ばくれつパンチ" },
			damage: "90+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、90ダメージ追加し、相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576682 },
		},
	],
	regulationMark: "F",
	rarity: "Ultra Rare",
	dexId: [534],
}

export default card
