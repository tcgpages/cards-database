import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "オニゴーリ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "くうきちゅうの すいぶんを こおらせ こおりの そうこうで からだを つつみこみ みを まもっている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ユキワラシ" },
	level: 43,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "いかついかお" },
			effect: { ja: "相手の「2進化ポケモン」のワザによるダメージは、このポケモンがバトル場にいるかぎり、すべて「-20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "いかくのつぶて" },
			damage: 50,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、相手プレイヤーは、手札から「トレーナー」「サポーター」を出して使えない。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699034,
				tcgplayer: 605830,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699034,
				tcgplayer: 605830,
			},
		},
	],
	rarity: "Rare",
	dexId: [362],
}

export default card
