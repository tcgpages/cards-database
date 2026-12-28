import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "ヘイラッシャ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 150,
	types: ["Water"],

	description: { ja: "大食らいだが エサを 取るのは 苦手。 シャリタツと コンビを 組んで 獲物を 捕らえるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶちかます" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
		},
		{
			name: { ja: "ひっさつウェーブ" },
			damage: "100+",
			cost: ["Water", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、すべてオモテなら、100ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 744982,
				tcgplayer: 589033,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [977],
}

export default card
