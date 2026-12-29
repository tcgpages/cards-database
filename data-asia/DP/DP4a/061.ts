import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ハッサム" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "はがねの からだを もつ。 めだまもようの ついた はさみを ふりあげて あいてを いかくする。" },
	stage: "Stage1",
	evolveFrom: { ja: "ストライク" },
	level: 42,

	attacks: [
		{
			name: { ja: "スペシャルブロー" },
			damage: "30+",
			cost: ["Metal"],
			effect: { ja: "相手に特殊エネルギーがついているなら、50ダメージを追加。" },
		},
		{
			name: { ja: "シザークロス" },
			damage: "50+",
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698721,
				tcgplayer: 606789,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698721 },
		},
	],
	rarity: "Rare",
	dexId: [212],
}

export default card
