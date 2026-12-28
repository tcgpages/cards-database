import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ロトム" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "とくしゅな モーターを うごかす どうりょくげんとして ながい あいだ けんきゅうされていた ポケモン。" },
	stage: "Basic",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "わるふざけ" },
			effect: { ja: "自分の番に1回使える。ウラになっている自分のサイドを1枚、自分の山札の一番上のカードと入れ替える。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "プラズマアロー" },
			cost: ["Lightning"],
			effect: { ja: "相手のポケモン1匹に、そのポケモンについているエネルギーの数×20ダメージ。このワザのダメージは弱点・抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 669021 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669021 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669021 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669021 },
		},
	],
	rarity: "Rare",
	dexId: [479],
}

export default card
