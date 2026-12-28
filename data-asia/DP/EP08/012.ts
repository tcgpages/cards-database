import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "ライボルト" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "たてがみから ほうでんしている。 ずじょうに かみなりぐもを つくり いなずまを おとして こうげきする。" },
	stage: "Stage1",
	evolveFrom: { ja: "ラクライ" },
	level: "34",

	attacks: [
		{
			name: { ja: "でんじは" },
			damage: 30,
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "ボルトクラッシュ" },
			damage: "40+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分のエネルギーを1個トラッシュし、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690693,
				tcgplayer: 609359,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690693,
				tcgplayer: 609359,
			},
		},
	],
	rarity: "None",
	dexId: [310],
}

export default card
