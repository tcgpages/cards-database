import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "ガラル ジグザグマ" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "この姿が いちばん 古い ジグザグマの 姿 らしい。 ジグザグ動いて あたりを 荒らす。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "かんしゃくヘッド" },
			effect: { ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。相手のポケモン1匹に、ダメカンを1個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ふいをつく" },
			damage: 30,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568455 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [263],
}

export default card
