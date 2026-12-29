import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "オーロンゲ" },
	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 170,
	types: ["Darkness"],

	description: { ja: "髪の毛を 全身に 巻きつけると 筋力が アップ。 カイリキーを ねじ伏せる パワーを 発揮する。" },
	stage: "Stage2",
	evolveFrom: { ja: "ギモー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "あくのせいやく" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、相手のバトルポケモンは、ワザを使うためのエネルギーが、無エネルギー1個ぶん多くなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "エナジープレス" },
			damage: "100+",
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×30ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482024,
				tcgplayer: 594973,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [861],
}

export default card
