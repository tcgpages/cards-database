import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ウルガモス" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 110,
	types: ["Fire"],

	description: { ja: "火山灰で 地上が 真っ暗に なったとき ウルガモスの 炎が 太陽の かわりに なったという。" },
	stage: "Stage1",
	evolveFrom: { ja: "メラルバ" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Θ（シータ）ストップ" },
			effect: { ja: "このポケモンは、相手のポケモンからの特性の効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "もえるりんぷん" },
			damage: "20+",
			cost: ["Fire"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージを追加。" },
		},
		{
			name: { ja: "ウィールウインド" },
			damage: 80,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563530,
				tcgplayer: 603991,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563530,
				tcgplayer: 603991,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [637],
}

export default card
