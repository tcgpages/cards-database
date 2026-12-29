import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "シビビール" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "食欲 旺盛な ポケモン。 獲物を 見つけると 襲いかかり 電気で しびれさせてから 食べる。" },
	stage: "Stage1",
	evolveFrom: { ja: "シビシラス" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "α（アルファ）回復" },
			effect: { ja: "このポケモンのHPが回復するとき、その回復する量は2倍になる。" },
		},
	],

	attacks: [
		{
			name: { ja: "あばれる" },
			damage: "50+",
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。ウラなら、このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563792,
				tcgplayer: 603742,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563792,
				tcgplayer: 603742,
			},
		},
	],
	rarity: "Common",
	dexId: [603],
}

export default card
