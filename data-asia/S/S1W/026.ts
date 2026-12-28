import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "ソーナンスV" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 220,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "ふんばりがえし" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "おたがいのバトルポケモンにのっているダメカンを、すべてのせ替える。" },
		},
		{
			name: { ja: "かげしばり" },
			damage: 70,
			cost: ["Psychic", "Psychic"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568539 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [202],
}

export default card
