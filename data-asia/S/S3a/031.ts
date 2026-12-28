import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "マホイップV" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 170,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "ぱらぱらシュガー" },
			cost: ["Psychic"],
			effect: { ja: "自分のベンチポケモン全員のHPを、それぞれ「30」回復する。" },
		},
		{
			name: { ja: "スイートスプラッシュ" },
			damage: 100,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたたねポケモンは、ワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571903 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [869],
}

export default card
