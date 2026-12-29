import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "アリアドス" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 110,
	types: ["Darkness"],

	description: { ja: "糸を はいて 獲物を 捕らえる。 夜に なると 巣から 離れて 積極的に 狩りを するぞ。" },
	stage: "Stage1",
	evolveFrom: { ja: "イトマル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "スパイダーネット" },
			effect: { ja: "自分の番に、このカードを手札から出して進化させたとき、1回使える。相手のベンチの進化ポケモンを1匹選び、バトルポケモンと入れ替える。" },
		},
	],

	attacks: [
		{
			name: { ja: "どくばり" },
			damage: 30,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568758 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [168],
}

export default card
