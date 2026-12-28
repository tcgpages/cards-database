import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ゴルーグ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: { ja: "マッハの スピードで 空を 飛ぶ。 胸の 封印を はがすと エネルギーが 暴走してしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゴビット" },

	attacks: [
		{
			name: { ja: "ディグアウト" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "自分の山札を上から1枚トラッシュし、そのカードが闘エネルギーなら、このポケモンにつける。" },
		},
		{
			name: { ja: "ダブルラリアット" },
			damage: "90×",
			cost: ["Fighting", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×90ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563553,
				tcgplayer: 603927,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563553 },
		},
	],
	rarity: "Common",
	dexId: [623],
}

export default card
