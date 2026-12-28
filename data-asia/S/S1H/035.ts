import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "ガラル タチフサグマ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 160,
	types: ["Darkness"],

	description: { ja: "ケンカを 繰り返し 進化。 腕をクロスし 叫ぶ 雄叫びは どんな 相手も 怯ませるぞ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ガラル マッスグマ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "あらくれシャウト" },
			effect: { ja: "自分の番に、このカードを手札から出して進化させたとき、1回使える。相手のポケモン1匹に、ダメカンを3個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ブロッキング" },
			damage: 90,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンはたねポケモンからワザのダメージを受けない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568452 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [862],
}

export default card
