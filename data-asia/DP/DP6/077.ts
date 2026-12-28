import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ムクホーク" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],
	stage: "Stage2",
	evolveFrom: { ja: "ムクバード" },
	level: 64,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "プロテクトウィング" },
			effect: { ja: "相手の「2進化ポケモン」のワザのダメージは、このポケモンがバトル場にいるかぎり、すべて「-20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "つむじかぜ" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のベンチポケモン1匹と、そのポケモンについているすべてのカードを、相手プレイヤーの山札にもどし、切る。" },
		},
		{
			name: { ja: "わしづかみ" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手はにげるができない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+30" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690636,
				tcgplayer: 608222,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690636,
				tcgplayer: 608222,
			},
		},
	],
	rarity: "Rare",
	dexId: [398],
}

export default card
