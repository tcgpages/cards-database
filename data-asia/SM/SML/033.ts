import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "バリヤード" },
	illustrator: "Hideki Ishikawa",
	category: "Pokemon",
	hp: 90,
	types: ["Fairy"],

	description: { ja: "素晴らしい パントマイムの 腕前。 見とれている 間に いつの間にか 本当に 壁が できているのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ハッピーマイム" },
			cost: ["Fairy"],
			effect: { ja: "おたがいのプレイヤーは、それぞれ山札を1枚引く。" },
		},
		{
			name: { ja: "おうふくビンタ" },
			damage: "40×",
			cost: ["Fairy", "Fairy"],
			effect: { ja: "コインを2回投げ、オモテの数×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564727 },
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [122],
}

export default card
