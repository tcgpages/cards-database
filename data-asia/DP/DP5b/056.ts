import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "エネコロロ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "うつくしい けなみを もち じょせいトレーナーに だいにんき。 きまった すみかを もたない。" },
	stage: "Stage1",
	evolveFrom: { ja: "エネコ" },
	level: 46,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "メロメロボディー" },
			effect: {
				ja: "このポケモンが、バトル場で相手のワザのダメージを受けたとき（このポケモンのHPがなくなっても）、このポケモンの持ち主はコインを1回投げる。オモテなら、そのワザを使ったポケモンをこんらんにする。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "エネアシスト" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュの基本エネルギーを1枚、自分のベンチポケモンにつける。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698413,
				tcgplayer: 606958,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698413,
				tcgplayer: 606958,
			},
		},
	],
	rarity: "Rare",
	dexId: [301],
}

export default card
