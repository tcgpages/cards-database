import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ゴルーグ" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "マッハの スピードで 空を 飛ぶ。 胸の 封印を はがすと エネルギーが 暴走してしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゴビット" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Θ（シータ）ストップ" },
			effect: { ja: "このポケモンは、相手のポケモンからの特性の効果を受けない。" },
		},
		{
			type: "Ability",
			name: { ja: "ダブルタイプ" },
			effect: { ja: "このポケモンは、場にいるかぎり超と闘の2つのタイプになる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ばかぢから" },
			damage: "80+",
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、40ダメージを追加してよい。その場合、このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563547,
				tcgplayer: 603928,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563547,
				tcgplayer: 603928,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [623],
}

export default card
