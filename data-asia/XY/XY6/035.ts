import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ジラーチ" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],

	description: { ja: "１０００年間で ７日だけ 目を 覚まし どんな 願い事でも かなえる 力を 使うという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ちいさなねがい" },
			cost: ["Metal"],
			effect: { ja: "自分の山札を上から7枚見て、その中から好きなカードを1枚選び、手札に加える。残りのカードは山札にもどし、山札を切る。" },
		},
		{
			name: { ja: "はめつのねがい" },
			cost: ["Metal", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーをすべてトラッシュする。次の相手の番の終わりに、このワザを受けたポケモンはきぜつする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563644,
				tcgplayer: 603840,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563644 },
		},
	],
	rarity: "Rare",
	dexId: [385],
}

export default card
