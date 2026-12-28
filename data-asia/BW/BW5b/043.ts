import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ケッキング" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 150,
	types: ["Colorless"],

	description: { ja: "世界一 ぐうたらな ポケモン。 寝転がっているだけに 見えるが 反撃の パワーを ためている。" },
	stage: "Stage2",
	evolveFrom: { ja: "ヤルキモノ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "おおざっぱ" },
			effect: { ja: "相手のバトル場にたねポケモンがいるなら、このポケモンはワザを使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "はかいのいちげき" },
			damage: 100,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569117,
				tcgplayer: 601524,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 569117 },
		},
	],
	rarity: "Rare",
	dexId: [289],
}

export default card
