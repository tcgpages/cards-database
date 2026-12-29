import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "イマクニ?のドードー" },
	illustrator: "Imakuni?",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],
	stage: "Basic",
	level: 15,

	abilities: [
		{
			type: "Ability",
			name: { ja: "【特殊能力】にげまくり" },
			effect: { ja: "このドードーがにげるときはカードを持ち、思い切り投げる。なぜなら逃げまくるから。スナップをきかせて水平に投げるとよく飛ぶぞ！" },
		},
	],

	attacks: [
		{
			name: { ja: "ハモる" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: {
				ja: "このワザを使ったプレイヤーはこのワザを使った瞬間から歌を歌いはじめなければならない。（歌を歌っている間、対戦は続行する。）歌が歌い終わったら、相手に30ダメージを与える。",
			},
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 562558 },
		},
	],
	rarity: "Uncommon",
	dexId: [84],
}

export default card
