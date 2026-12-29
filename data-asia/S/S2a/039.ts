import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ダグトリオ" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "チームワークに すぐれた 三つ子の ディグダ。 地下 １００キロまで 掘って 地震を 起こすこともある。" },
	stage: "Stage1",
	evolveFrom: { ja: "ディグダ" },

	attacks: [
		{
			name: { ja: "あなをほる" },
			damage: 30,
			cost: ["Fighting"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "どろばくだん" },
			damage: 70,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570312 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [51],
}

export default card
