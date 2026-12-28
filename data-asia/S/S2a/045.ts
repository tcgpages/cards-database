import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "オトスパスV" },
	illustrator: "PLANETA Igarashi",
	category: "Pokemon",
	hp: 210,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "がんじがらめ" },
			damage: 20,
			cost: ["Fighting"],
			effect: { ja: "次の相手の番、このワザを受けたたねポケモンは、ワザが使えない。" },
		},
		{
			name: { ja: "ムーンサルトプレス" },
			damage: "120+",
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、100ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570318 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [853],
}

export default card
