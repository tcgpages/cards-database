import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "デオキシス" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "宇宙ウィルスが 突然変異を 起こして ポケモンに なった。 オーロラの 近くに 現れる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ファーストコンタクト" },
			cost: ["Colorless"],
			effect: { ja: "このワザは、先攻プレイヤーの最初の番でも使える。自分の山札を2枚引く。" },
		},
		{
			name: { ja: "オーバースマッシュ" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使う「オーバースマッシュ」のダメージは「+60」される。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563638,
				tcgplayer: 603815,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563638 },
		},
	],
	rarity: "Rare",
	dexId: [386],
}

export default card
