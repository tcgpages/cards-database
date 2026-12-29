import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "レックウザ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 120,
	types: ["Dragon"],

	description: { ja: "はるか 上空の オゾン層の 中を 飛んでいるため 最近まで 姿を 見た 者は いなかった。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "そらをとぶ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。オモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "スパイラルラッシュ" },
			damage: "90+",
			cost: ["Fire", "Lightning", "Lightning", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			foil: "cracked-ice",
			thirdParty: {
				tcgplayer: 602136,
				cardmarket: 553873,
			},
		},
	],
	rarity: "Promo",
	dexId: [384],
}

export default card
