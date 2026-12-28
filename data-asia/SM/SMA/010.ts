import { Card } from "../../../interfaces"
import Set from "../SMA"

const card: Card = {
	set: Set,
	name: { ja: "ニャヒート" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "首の 付け根に 炎の 鈴が ある。 炎が 噴きだすとき リンリンと 高い音が 鳴る。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニャビー" },

	attacks: [
		{
			name: { ja: "みだれひっかき" },
			damage: "20×",
			cost: ["Fire"],
			effect: { ja: "コインを3回投げ、オモテの数×20ダメージ。" },
		},
		{
			name: { ja: "かえんほうしゃ" },
			damage: 90,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを、1個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 565162,
				tcgplayer: 597567,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [726],
}

export default card
